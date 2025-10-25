# Git Workflow

This guide covers Git workflow, commit conventions, branch naming, and pull request process for the boilerplate

---

## Contents

- [**Branch Naming**](#branch-naming) - Naming conventions for branches
- [**Commit Messages**](#commit-messages) - Conventional commit format
- [**Git Hooks**](#git-hooks) - Husky pre-commit and pre-push hooks
- [**Pull Request**](#pull-request) - PR guidelines

---

## Branch Naming

### Branch Types

Use the following prefixes for branch names:

```bash
# Features
feat/description-of-feature
feat/user-authentication

# Bug fixes
fix/description-of-bug
fix/login-validation-error

# Hotfixes (urgent fixes)
hotfix/description-of-urgent-fix
hotfix/security-vulnerability

# Documentation
docs/description-of-docs
docs/api-documentation-update

# Refactoring
ref/description-of-refactor
ref/component-structure-cleanup

# Configuration
config/description-of-config
config/eslint-rules-update
```

---

## Commit Messages

Follow the [**Conventional Commits**](https://www.conventionalcommits.org/) specification

### Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

| Type    | Description                           | Example                                      |
|---------|---------------------------------------|----------------------------------------------|
| `feat`  | New feature                           | `feat:     Add user registration form`       |
| `fix`   | Bug fix                               | `fix:      Resolve memory leak in component` |
| `docs`  | Documentation changes                 | `docs:     Update API documentation`         |
| `style` | Code style changes (formatting, etc.) | `style:    Fix ESLint warnings`              |
| `ref`   | Code refactoring                      | `ref:      Simplify component logic`         |
| `test`  | Adding or updating tests              | `test:     Add unit tests for utils`         |
| `perf`  | Performance improvements              | `perf:     Optimize component rendering`     |
| `chore` | Build process, dependencies           | `chore:    Update dependencies`              |
| `ci`    | CI/CD changes                         | `ci:       Add automated testing`            |

### Breaking Changes

Use `!` after the type/scope to indicate breaking changes:

```bash
# Breaking change without scope
feat!: Send an email to the customer when a product is shipped

# Breaking change with scope
feat(api)!: Send an email to the customer when a product is shipped

# Other breaking change examples
fix!: Remove deprecated API endpoint
ref!: Change component prop interface
```

### Examples

```bash
# Regular commits
feat(auth): Add login form
fix(navbar): Some fix
docs(readme): Update instructions
ref(components): Extract reusable button component
test(utils): Add tests for utilities
perf(api): Optimize query

# With scope
feat(modules/user): Implement user profile
fix(shared/components): Resolve button hover
docs(development): Update git workflow guide
perf(components): Reduce bundle size

# Breaking changes with !
feat!: Change user authentication flow
feat(api)!: Send email notifications for all orders
fix!: Remove deprecated user endpoints

# Breaking changes with footer (alternative)
feat(api): Change user authentication flow

BREAKING CHANGE: Authentication now requires JWT tokens
```

---

## Git Hooks

The project uses Husky to run automated checks before commits

### Pre-commit Hook

Automatically runs on `git commit`:

```bash
# What runs:
1. Full linting check (ESLint + Stylelint)
2. TypeScript type checking
```

**Files checked:**
- `.ts`, `.tsx` files → ESLint/Typescript
- `.css`, `.scss` files → Stylelint

### Pre-push Hook

Automatically runs on `git push`:

```bash
# What runs:
1. Full linting check (ESLint + Stylelint)
2. TypeScript type checking
3. Unit tests (Vitest)
```

### Bypassing Hooks

**Not recommended**, but if necessary:

```bash
# Skip pre-commit hook
git commit --no-verify -m "fix: Emergency fix"

# Skip pre-push hook
git push --no-verify
```

---

## Pull Request

### Creating a PR

1. **Create feature branch:**
```bash
git checkout -b feature/new-feature
```

2. **Make changes and commit:**
```bash
git add .
git commit -m "feat: Add new feature"
git push origin feature/new-feature
```

3. **Create Pull Request:**
   - Use title
   - Fill out PR template (optional)
   - Link related issues  (optional)

### PR Title Format

```
<type>: Brief description

Examples:
feat: Add user authentication system
fix: Resolve mnavigation issues
docs: Update development workflow guide
```

### PR Description Template (optional)

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bugfix
- [ ] Feature
- [ ] Code style update
- [ ] Refactoring
- [ ] CI-related changes
- [ ] Documentation content changes
- [ ] Tests
- [ ] Other

## Checklist
- [ ] Code follows project standards
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

