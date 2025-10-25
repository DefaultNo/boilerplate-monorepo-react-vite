# Code Generators

System for automated code generation to quickly create components, 
modules, services, and hooks in the project

---

## Contents

- [**Overview**](#overview) - System architecture and benefits
- [**Available Commands**](#available-commands) - All generator commands
- [**Component Generation**](#component-generation) - Creating React components
- [**Module Generation**](#module-generation) - Creating complete modules
- [**Service Generation**](#service-generation) - Creating services
- [**Hook Generation**](#hook-generation) - Creating React hooks
- [**File Locations**](#file-locations) - Where files are created
- [**Generation Features**](#generation-features) - Formatting and validation
- [**System Architecture**](#system-architecture) - How the generator works
- [**Configuration**](#configuration) - Extending the system
- [**Examples**](#examples) - Real-world usage examples

---

## Overview

The code generators provide automated creation of boilerplate code following project conventions

---

## Available Commands

### Main Commands

```bash
# Show help
yarn generate --help

# Create component
yarn generate:component <name> [options]

# Create module
yarn generate:module <name>

# Create service
yarn generate:service <name> [options]

# Create hook
yarn generate:hook <name> [options]
```

### Alternative Syntax

```bash
yarn generate component <name> [options]
yarn generate module <name>
yarn generate service <name> [options]
yarn generate hook <name> [options]
```

---

## Component Generation

### Basic Usage

```bash
# Create component in shared/components
yarn generate:component button

# Create component in specific module
yarn generate:component product-card --module shop
```

### Component Options

- `--module <name>` - Place component in specific module
- `--with-tests` - Generate test file
- `--with-stories` - Generate Storybook stories
- `--with-scss` - Generate SCSS module file

### Examples

```bash
# Simple component
yarn generate:component loading-spinner

# Component with all options
yarn generate:component user-card --module user --with-tests --with-stories --with-scss

# Component with tests only
yarn generate:component modal --with-tests
```

### Generated Component Structure

**Base files (always created):**
```
src/[location]/component-name/
├── index.ts                           # Exports
├── component-name.component.tsx       # React component
└── component-name.types.ts            # TypeScript types
```

**Additional files (optional):**
```
├── component-name.stories.tsx         # Storybook stories (--with-stories)
├── component-name.module.scss         # SCSS styles (--with-scss)
└── __tests__/
    └── component-name.spec.tsx        # Tests (--with-tests)
```

---

## Module Generation

### Usage

```bash
# Create new module
yarn generate:module auth
yarn generate:module shop
yarn generate:module blog
```

### Generated Module Structure

```
src/modules/module-name/
├── index.ts                   # Main module export
├── components/
│   └── index.ts               # Component exports
├── lib/
│   ├── index.ts               # Library exports
│   ├── hooks/
│   │   └── index.ts           # React hooks
│   ├── services/
│   │   └── index.ts           # Services
│   └── utils/
│       └── index.ts           # Utilities
├── model/
│   ├── index.ts               # Model exports
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── constants/
│   │   └── index.ts           # Constants
│   └── enums/
│       └── index.ts           # Enumerations
└── ui/
    └── index.ts               # UI components
```

---

## Service Generation

### Usage

```bash
# Create service in shared/lib/services
yarn generate:service auth

# Create service in specific module
yarn generate:service payment --module shop --with-tests
```

### Generated Service Structure

```
src/[location]/service-name-service/
├── index.ts                           # Exports
├── service-name.service.ts            # Service class
├── service-name.types.ts              # TypeScript types
└── __tests__/                         # (--with-tests)
    └── service-name.service.spec.ts   # Service tests
```

### Example Generated Service

```typescript
export class TestService {
    private readonly config: ITestServiceConfig

    constructor(config: ITestServiceConfig) {
        this.config = config
    }

    public execute(): ITestServiceResult {
        return {
            config:  this.config,
            success: true,
            data:    null,
        }
    }
}

```

---

## Hook Generation

### Usage

```bash
# Create hook in shared/lib/hooks
yarn generate:hook use-auth

# Create hook in specific module
yarn generate:hook use-cart --module shop --with-tests
```

### Generated Hook Structure

```
src/[location]/hook-name/
├── index.ts                           # Exports
├── hook-name.hook.ts                  # React hook
├── hook-name.types.ts                 # TypeScript types
└── __tests__/                         # (--with-tests)
    └── hook-name.hook.spec.ts         # Hook tests
```

### Example Generated Hook

```typescript
export const useTest = (
    options: IUseTestHookOptions,
): IUseTestHookResult => {
    return {
        options,
    }
}

```

---

## File Locations

### Components

**Without module specification:**
```
src/shared/components/component-name/
```

**With module specification:**
```
src/modules/[module-name]/components/[component-name]/
```

### Services

**Without module specification:**
```
src/shared/lib/services/[service-name]/
```

**With module specification:**
```
src/modules/[module-name]/lib/services/[service-name-service]/
```

### Hooks

**Without module specification:**
```
src/shared/lib/hooks/[hook-name]/
```

**With module specification:**
```
src/modules/[module-name]/lib/hooks/[hook-name]/
```

### Modules

```
src/modules/[module-name]/
```

---

## Generation Features

### Automatic Name Formatting

- `product-card` → `ProductCard` (PascalCase for components)
- `use-cart` → `useCart` (camelCase for hooks)
- `payment-service` → `PaymentService` (PascalCase for services)
- All files created in kebab-case

### Name Validation

- **Components/Services/Hooks:** letters, numbers, and hyphens only
- **Modules:** lowercase letters and hyphens only

### Existence Check

Generator checks if file/folder with such name already exists.

---

## System Architecture

### Configuration Approach

Each generator type has its own config in `configs/`:

```typescript
// component.config.ts
export const componentGeneratorConfig: IGeneratorConfig = {
  type: 'component',
  targetPath: 'src/shared/components/{{componentNameKebab}}',
  templates: [
    {
      templatePath: 'component/component.tsx.template',
      outputPath: '{{componentNameKebab}}.component.tsx'
    },
    {
      templatePath: 'component/component.stories.tsx.template',
      outputPath: '{{componentNameKebab}}.stories.tsx',
      condition: (context) => context.withStories  // Conditional generation
    }
  ]
}
```

### System Structure

```
scripts/generators/
├── generate-flexible.script.ts        # Main script
├── configs/                           # Generator configurations
│   ├── component.config.ts            # Component config
│   ├── module.config.ts               # Module config
│   ├── service.config.ts              # Service config
│   ├── hook.config.ts                 # Hook config
│   └── index.ts                       # Config exports
├── templates/                         # File templates
│   ├── component/                     # Component templates
│   ├── module/                        # Module templates
│   ├── service/                       # Service templates
│   └── hook/                          # Hook templates
├── utils/                             # Utilities
│   ├── generator.util.ts              # Universal generation
│   ├── file.util.ts                   # File operations
│   └── string.util.ts                 # String formatting
└── types/                             # TypeScript types
    └── generator.types.ts
```

---

## Configuration

You can easily add new templates for generation.

### Adding New Generator Type

**1. Create config:**
```typescript
// configs/page.config.ts
export const pageGeneratorConfig: IGeneratorConfig = {
  type: 'page',
  targetPath: 'src/pages/{{componentNameKebab}}',
  templates: [
    {
      templatePath: 'page/page.tsx.template',
      outputPath: '{{componentNameKebab}}.page.tsx'
    },
    {
      templatePath: 'page/page.async.tsx.template', 
      outputPath: '{{componentNameKebab}}.page.async.tsx'
    }
  ]
}
```

**2. Create templates:**
```
templates/page/
├── page.tsx.template
└── page.async.tsx.template
```

**3. Add to main script:**
```typescript
case 'page': {
  this.generatePage()
  break
}
```

### Template Variables

- `{{componentName}}` - original name
- `{{componentNamePascal}}` - PascalCase (ProductCard)
- `{{componentNameKebab}}` - kebab-case (product-card)
- `{{componentNameCamel}}` - camelCase (productCard)
- `{{moduleName}}` - module name
- `{{moduleNamePascal}}` - PascalCase module name

### Conditions in Configs

```typescript
{
  templatePath: 'component/component.mobile.tsx.template',
  outputPath: '{{componentNameKebab}}.mobile.tsx',
  condition: (context) => context.withMobile  // Custom condition
}
```

---

## Examples

### Creating Complete Shop Module

```bash
# 1. Create module
yarn generate:module shop

# 2. Add components
yarn generate:component product-card --module shop --with-tests --with-stories --with-scss
yarn generate:component cart-item --module shop --with-tests --with-scss

# 3. Add services
yarn generate:service payment --module shop --with-tests
yarn generate:service catalog --module shop --with-tests

# 4. Add hooks
yarn generate:hook use-cart --module shop --with-tests
yarn generate:hook use-checkout --module shop
```

### Creating Shared Components

```bash
# UI components
yarn generate:component button --with-tests --with-stories --with-scss
yarn generate:component modal --with-tests --with-stories
yarn generate:component loading-spinner --with-scss

# Shared services
yarn generate:service api --with-tests
yarn generate:service storage --with-tests

# Shared hooks
yarn generate:hook use-local-storage --with-tests
yarn generate:hook use-debounce
```

---

## Important Notes

### Export Management

After creating components/services/hooks, don't forget to add exports:

```typescript
// src/modules/shop/components/index.ts
export * from './product-card'  // <- uncomment and add

// src/modules/shop/lib/services/index.ts  
export * from './payment-service'  // <- uncomment and add
```

