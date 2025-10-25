# Project Structure

This document explains the organization and structure

---

## Contents

- [**Overview**](#overview) - Project architecture overview
- [**Root Structure**](#root-structure) - Main project directories
- [**Source Code Structure**](#source-code-structure-src) - Detailed src/ organization
- [**Simplified FSD Layer Explanation**](#simplified-fsd-layer-explanation) - Feature-Sliced Design layers
- [**Module Structure**](#module-structure) - Module organization
- [**File Naming Conventions**](#file-naming-conventions) - Consistent naming rules
- [**Configuration Structure**](#configuration-structure) - Config and scripts organization
- [**Import Paths**](#import-paths) - Path aliases and clean imports
- [**Public API Pattern**](#public-api-pattern) - Module export strategy
- [**Best Practices**](#best-practices) - Development guidelines

---

## Overview

The project follows a simplified FSD approach. [**FSD Documentation**](https://feature-sliced.github.io/documentation/ru/docs/get-started/overview)

---

## Root Structure

```
project-name/
├── .storybook/           # Storybook configuration
├── backups/              # Backups (e.g., i18n translations)
├── config/               # Configuration files
├── docs/                 # Documentation
├── playwright/           # E2E tests
├── public/               # Static assets
├── scripts/              # Build and utility scripts
├── src/                  # Source code
├── package.json          # Dependencies and scripts
├── vite.config.ts        # Vite configuration
├── vitest.config.ts      # Vitest configuration
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project overview
```

---

## Source Code Structure (`src/`)

```
src/
├── app/                  # Global application layer
│   ├── config/           # App configuration
│   │   ├── i18n/         # Internationalization config
│   │   └── theme/        # Theme configuration
│   ├── contexts/         # Global app contexts
│   ├── providers/        # Global app providers
│   ├── styles/           # Global styles
│   └── typings/          # Global type definitions
├── modules/              # Business modules (FSD)
│   ├── auth/             # Authentication module
│   └── user/             # User management module
├── pages/                # Application pages
│   └── home/             # Home page
├── shared/               # Shared resources
│   ├── components/       # Reusable UI components
│   ├── lib/              # Utilities and helpers
│   └── model/            # Shared models (types, enums, etc.)
├── widgets/              # Complex UI widget blocks
│   ├── navbar/           # Navigation bar
│   └── sidebar/          # Sidebar widget
└── main.tsx              # Application entry point
    
```

---

## Simplified FSD Layer Explanation

### `app/` - Application Layer
Contains application-wide configuration and setup:
- **Providers**: Theme, i18n, routing providers
- **Config**: Global configuration files
- **Styles**: GlobalSCSS files
- **Contexts**: React contexts for global state

### `pages/` - Pages Layer
Full application pages that combine UI from modules:
- Each page is a complete route
- Pages orchestrate modules and widgets
- Example: `home/` page combines multiple modules

### `modules/` - Modules Layer
Business logic, combine features and entities:
- Each module represents a business domain
- Contains model, components, ui - ready-made functional blocks that combine components
- Examples: `auth/`, `user/` modules

### `shared/` - Shared Layer
Reusable code across the application:
- **Components**: UI components used everywhere
- **Lib**: Utilities, hooks, services
- **Model**: Shared types and constants

### `widgets/` - Widgets Layer
Complex, self-contained UI blocks:
* May combine multiple modules
* Examples: `navbar/`, `sidebar/`

---

## Module Structure

Each module follows a consistent structure:

```
modules/auth/
├── components/                      # Clean and reusable components
│   ├── auth-form/                   # Component example
│   │   ├── auth-form.component.tsx  # Main component for the auth form
│   │   ├── auth-form.types.tsx      # Types and interfaces for auth form
│   │   ├── auth-form.styles.tsx     # Styles for auth form (CSS-in-JS or .module for SCSS)
│   │   └── index.ts                 # Public export of the auth form component
│   ├── auth-welcome/                # Component example
│   └── index.ts                     # Public export of all components in the auth module
├── model/                           # Business logic
│   ├── store/                       # State management
│   ├── schemas/                     # Schemas for working with 'zod'
│   ├── types/                       # TypeScript types
│   └── constants/                   # Constants for module
├── ui/                              # User interface
│   └── auth-block/                  # Ready-made functional block, combines components
└── index.ts                         # Public API
```

## File Naming Conventions

### Components
- `component-name.component.tsx` - React components
- `component-name.module.scss` or `component-name.styles.ts` - Component styles
- `component-name.spec.tsx` - Unit tests
- `component-name.stories.tsx` - Storybook stories

### Hooks
- `use-hook-name.hook.ts` - Custom hooks
- `use-hook-name.types.ts` - Hook types

### Services
- `service-name.service.ts` - Service classes
- `service-name.types.ts` - Service types

### Utils
- `util-name.util.ts` - Utility functions

> All other files follow this naming convention to ensure consistency and clarity throughout the code base.

---

## Configuration Structure

### `config/` Directory
```
config/
├── vite/                           # Vite configuration
│   ├── build/                      # Build settings
│   ├── css/                        # CSS processing
│   ├── env/                        # ENV configuratioin
│   ├── plugins/                    # Vite plugins
│   ├── resolve/                    # Vite path resolvers
│   └── server/                     # Dev server settings
│   └── types/                      # Types for vite configuration
│   ├── vite.config.factory.ts      # Factory function to generate Vite config
│   └── index.ts                    # Entry point
└── vitest/                         # Testing configuration
    ├── projects/                   # Test projects
    └── types/                      # Test types
```

### `scripts/` Directory
```
scripts/
├── generators/                     # Code generators
│   ├── configs/                    # Generator configurations
│   ├── templates/                  # Code templates
│   └── utils/                      # Generator utilities
├── i18n/                           # i18n scripts
└── theme/                          # Theme generation scripts
└── .../                            # ...
```

---

## Import Paths

The project uses path aliases for clean imports:

```typescript
// Instead of relative paths
import { Button } from '../../../shared/components/button'

// Use aliases
import { Button } from '@/shared/components'
```

Available aliases:
- `@/`        - Points to `src/`
- `@/shared`  - Points to `src/shared/`
- `@/modules` - Points to `src/modules/`
- `@/pages`   - Points to `src/pages/`
- `@/widgets` - Points to `src/widgets/`

---

## Public API Pattern

Each layer/module exposes only necessary parts through `index.ts`:

```typescript
// src/shared/components/index.ts
export { Button } from './button'
export { Input } from './input'
// Internal utilities are not exported
```

Each module exposes only selected components, logic, and types via a single index.ts file:

```typescript
// src/modules/auth/index.ts

export { AuthForm } from './components';
export { useAuth } from './model/store';
export type { AuthFormProps } from './components';

// Internal logic, helpers, schemas, etc. are not exported
```

This allows other parts of the app to consume the module like this:

```typescript
import { AuthForm, useAuth } from '@/modules/auth';
```

---

## Best Practices

### File Organization
- Keep related files together
- Use consistent naming conventions
- Export only public APIs
- Separate concerns (UI, logic, types)

### Module Design
- Each module should be self-contained
- Dependencies flow downward (shared → modules → pages)
- Keep modules focused on a single responsibility

### Import Rules
- Use absolute imports with aliases
- Import from public APIs only
- Group imports: external → internal → relative

