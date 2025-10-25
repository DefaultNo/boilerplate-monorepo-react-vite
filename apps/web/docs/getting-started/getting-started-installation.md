# Installation

---

## Required Software

- **Node.js 18+** 
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`


- **Yarn 1.22+**
  - Install globally: `npm install -g yarn`
  - Verify installation: `yarn --version`


- **Git**
  - Download from [git-scm.com](https://git-scm.com/)
  - Verify installation: `git --version`

---

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd boilerplate-react-vite-modular
```

### 2. Install Dependencies

```bash
yarn install
```

### 3. Verify Installation

Run the development server:

```bash
yarn dev
```

---

## Troubleshooting

### Common Issues

**Permission errors on Windows:**
```bash
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Yarn cache issues:**
```bash
# Clear yarn cache
yarn cache clean
# Reinstall dependencies
rm -rf node_modules yarn.lock
yarn install
```


