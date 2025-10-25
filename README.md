# Turborepo Boilerplate React/Vite

## Monorepo with [Turborepo](https://turborepo.com/docs)

This project uses [**Turborepo**](https://turborepo.com/docs) for managing multiple applications and packages

### Available Commands

```bash
# Development
yarn dev          # Start all applications in development mode
yarn start        # Alias for yarn dev

# Building
yarn build        # Build all applications

# Testing
yarn test         # Run all tests
yarn test:unit    # Run unit tests
yarn test:e2e     # Run end-to-end tests

# Code Quality
yarn lint         # Lint all applications
yarn lint:fix     # Fix linting issues
yarn type-check   # Type check all applications

# Utilities
yarn clean        # Clean build artifacts
```

### Applications

[**Web** - React + Vite application](apps/web/README.md)

... add more as needed to `apps/`

### Packages

Shared packages will be added to the `packages/` directory as needed


