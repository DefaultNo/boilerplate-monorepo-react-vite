# Development

This section covers development workflow and standards

---

## Contents

- [**Git Workflow**](development-git-workflow.md) - Git rules, branches, commits, and pull requests

---

## Overview

This boilerplate includes several tools and configurations to ensure code quality and consistent development workflow:

- **Husky** - Git hooks for automated checks
- **Lint-Staged** - Run linters on staged files
- **ESLint (Stylistic)** - JavaScript/TypeScript linting
- **Stylelint** - CSS/SCSS linting
- **Conventional Commits** - Standardized commit messages

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feat: Add new feature"

# Push
git push origin feature/new-feature
```
