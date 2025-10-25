# First Steps

## Creating Component

### Using the Generator

The boilerplate includes a component generator:

```bash
# Use generator
yarn generate

# Or directly generate a component
yarn generate:component
```

## Development Workflow

### 1. Start Development Server

```bash
yarn dev
```

### 2. View Changes

- **Application:** `http://localhost:3000`
- **Storybook:** `yarn storybook` then `http://localhost:6006`

### 3. Run Tests

```bash
# Run all tests
yarn test:vitest

# Run tests with UI
yarn test:vitest:ui

# Run specific test file
yarn test:vitest src/shared/components/button/__tests__/button.spec.tsx
```

### 4. Lint Code

```bash
# Check for issues
yarn lint

# Fix auto-fixable issues
yarn lint:fix
```
