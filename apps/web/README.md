# Web Application - React Vite Modular Boilerplate

## Navigation

| Section                                   | Description                         |
|-------------------------------------------|-------------------------------------|
| [Documentation](#documentation)           | Documentation navigation            |
| [Quick Start](#quick-start)               | Quick start project                 |
| [Available Commands](#available-commands) | Available package.json yarn scripts |
| [Project Structure](#project-structure)   | Project structure overview          |
| [Included](#included)                     | What's included                     |

---

## [**Documentation**](./docs/ROOT.md)

#### Documentation navigation in the [**ROOT**](./docs/ROOT.md) file

---

## Quick start

### Requirements

- Node.js 18+ 
- Yarn 1.22+
- Git

### Setup

1. Install dependencies:
```bash
yarn install
```

2. Start the project:
```bash
yarn dev
```

### Available commands

```bash
# Development
yarn dev                   # Start development server
yarn dev:prod              # Start development server in production mode
yarn build                 # Build for production
yarn build:dev             # Build for development
yarn build:staging         # Build for staging
yarn build:analyze         # Build and analyze bundle size
yarn preview               # Preview production build
yarn preview:staging       # Preview staging build
yarn preview:development   # Preview development build

# Testing
yarn test                  # Run all tests (Vitest)
yarn test:vitest           # Run Vitest tests
yarn test:vitest:ui        # Run Vitest tests with UI
yarn test:unit             # Run unit tests only
yarn test:unit:ui          # Run unit tests with UI
yarn test:storybook        # Run Storybook tests
yarn test:e2e              # Run end-to-end tests
yarn test:e2e:headed       # Run e2e tests with browser UI
yarn test:e2e:debug        # Run e2e tests in debug mode
yarn test:e2e:report       # Show e2e test report

# Linting and formatting
yarn lint                  # Run ESLint and Stylelint
yarn lint:fix              # Fix ESLint and Stylelint issues
yarn eslint                # Run ESLint only
yarn eslint:fix            # Fix ESLint issues
yarn stylelint             # Run Stylelint only
yarn stylelint:fix         # Fix Stylelint issues

# Code generators
yarn generate              # Interactive code generator
yarn generate:component    # Generate component
yarn generate:module       # Generate base module
yarn generate:service      # Generate base service class
yarn generate:hook         # Generate base hook

# Documentation
yarn storybook             # Start Storybook development server
yarn storybook:build       # Build Storybook for production

# Internationalization 
# (USE ONLY "i18n:extract", it combines scan and generate-types scripts)
yarn i18n:scan             # Scan source code for translation keys  
yarn i18n:generate-types   # Generate TypeScript types for translations 
yarn i18n:extract          # Extract translations safely  

# Theme management
yarn theme:generate        # Generate theme utilities (triggers when dev starts)
```

---

## Project structure

#### Simplified FSD approach. [FSD Documentation](https://feature-sliced.github.io/documentation/ru/docs/get-started/overview)

```
src/
├── app/        # Global files. Routing, entry points, global styles, providers, etc.
├── modules/    # Application modules
├── pages/      # Full pages of the application. Combine the UI from 'modules'
├── shared/     # Reusable code
├── widgets/    # Self-contained pieces of functionality or interface (sidebar, navbar, etc.)
└── main.tsx/   # Entry point
```

---

## Included features

### Routing system
- Centralized route configuration

### Theme system
- Theme support
- Custom theme utilities and hooks
- Time-based theme switching

### Internationalization (i18n)
- Multi-language support
- TypeScript types generation for translations
- Typed translation hooks

### HTTP services
- HTTP service factory pattern

### Code generators
- Component generator with templates
- Module generator for modules structure
- Service class generator
- Custom hook generator

### Development tools
- ESLint + Stylelint configuration
- Husky git hooks
- Lint-staged for staged files
- Vitest for unit testing
- Playwright for e2e testing
- Storybook for component docs
- Bundle analysis tools
