# Routing System

Centralized routing system with typed routes, role-based protection, and nested layouts

---

## Contents

- [**Overview**](#overview) - System overview
- [**Core Concepts**](#core-concepts) - Key components and types
- [**Route Configuration**](#route-configuration) - How to configure routes
- [**Protected Routes**](#protected-routes) - Authentication and authorization
- [**Nested Routes**](#nested-routes) - Complex layouts and nesting
- [**Role-based Components**](#role-based-components) - Different components for different roles
- [**Adding Routes**](#adding-routes) - Step-by-step guide
- [**Advanced Configuration**](#advanced-configuration) - Route groups and helpers
- [**Dynamic Routes**](#dynamic-routes) - URL building with parameters
- [**Best Practices**](#best-practices) - Development guidelines
- [**Error Handling**](#error-handling) - Fallback and error routes

---

## Overview

The routing system is built in a **modular and scalable way**, where each domain (auth, admin, public, etc.) defines its own routes. The `appRouteConfig` acts as the **single source of truth** and entry point for application routes.

---

## Core Concepts

### 1. **Typed Routes**

Route identifiers used in configs. Keys to appRouteConfig:

```typescript
export enum AppRoutes {
  HOME = 'HOME',
  SIGN_IN = 'SIGN_IN',
  DASHBOARD = 'DASHBOARD',
  ADMIN_PANEL = 'ADMIN_PANEL'
}
```

### 2. **AppRouterKeys Constants**

Defines URL paths for application pages:

```typescript
export class AppRouterKeys {
  static readonly HOME = '/home'
  static readonly SIGN_IN = '/sign-in'
  static readonly DASHBOARD = '/dashboard'
  static readonly ADMIN_PANEL = '/admin'
  static readonly USER_PROFILE = '/users/:userId/profile'
}
```

> **Important:** In the config, the `path` attribute can always only be a key from AppRouterKeys.

### 3. **Route Configuration**

Each route in `appRouteConfig` follows the `AppRouteProps` interface:

```typescript
interface AppRouteProps {
  path: RouterPath
  roles?: UserRole[]
  element: ReactNode
  layout?: ComponentType<{ children: ReactNode }>
  guestOnly?: boolean
  authOnly?: boolean
  children?: AppRouteProps[]
  roleComponents?: Partial<Record<UserRole, ReactNode>>
}
```

### Route Properties

| Property          | Type                                     | Description                                                                                                           |
|-------------------|------------------------------------------|-----------------------------------------------------------------------------------------------------------------------|
| `path`            | `RouterPath`                             | The URL path for the route. Must be one of the constants from `AppRouterKeys`.                                        |
| `element`         | `ReactNode`                              | The main component rendered for the route. Used as fallback if no role-specific component is found.                   |
| `layout?`         | `ComponentType<{ children: ReactNode }>` | Optional layout component to wrap the route's `element`. Useful for auth flows, dashboards, etc.                      |
| `roles?`          | `UserRole[]`                             | Optional list of allowed user roles. If provided, route is restricted to those roles.                                 |
| `guestOnly?`      | `boolean`                                | If `true`, route is only available to unauthenticated users (e.g., sign-in/sign-up pages).                            |
| `authOnly?`       | `boolean`                                | If `true`, route is only accessible to authenticated users. Used for protected pages.                                 |
| `children?`       | `AppRouteProps[]`                        | Nested routes (React Router's nested routing). These routes inherit access flags from their parent unless overridden. |
| `roleComponents?` | `Partial<Record<UserRole, ReactNode>>`   | Optional role-specific components. Different components rendered based on user's role.                                |

---

## Route Configuration

### Basic Route

```typescript
{
  path: AppRouterKeys.HOME,
  element: <HomePage />,
  layout: MainLayout
}
```

### Protected Route

```typescript
{
  path: AppRouterKeys.PROFILE,
  element: <ProfilePage />,
  authOnly: true,
  layout: MainLayout
}
```

### Role-based Route

```typescript
{
  path: AppRouterKeys.ADMIN_PANEL,
  element: <AdminPanel />,
  authOnly: true,
  roles: [UserRole.ADMIN]
}
```

---

## Protected Routes

### Authentication Protection

```typescript
// Only authenticated users
{
  path: AppRouterKeys.PROFILE,
  element: <ProfilePage />,
  authOnly: true
}
```

### Guest Only Routes

```typescript
// Only non-authenticated users
{
  path: AppRouterKeys.SIGN_IN,
  element: <SignInPage />,
  guestOnly: true
}
```

### Role-based Access

```typescript
// Specific roles only
{
  path: AppRouterKeys.ADMIN_PANEL,
  element: <AdminPanel />,
  authOnly: true,
  roles: [UserRole.ADMIN, UserRole.MODERATOR]
}
```

---

## Nested Routes

### Simple Nesting

```typescript
{
  path: AppRouterKeys.HOME,
  element: <Home />,
  authOnly: true,
  children: [
    {
      path: AppRouterKeys.DASHBOARD,
      element: <DashboardPage />
    }
  ]
}
```

### Complex Nesting with `<Outlet />`

```typescript
{
  path: AppRouterKeys.APP,
  element: <AppWrapper />, // Use HOC with <Outlet /> inside
  children: [
    {
      path: AppRouterKeys.DASHBOARD, // Will be rendered in place <Outlet />
      children: [
        {
          path: AppRouterKeys.DASHBOARD_OVERVIEW,
          element: <DashboardOverview />
        },
        {
          path: AppRouterKeys.DASHBOARD_ANALYTICS,
          element: <DashboardAnalytics />
        }
      ]
    }
  ]
}
```

### Inheritance

`authOnly`, `guestOnly`, and `roles` cascade to children, unless explicitly overridden:

```typescript
{
  path: AppRouterKeys.HOME,
  element: <Home />,
  authOnly: true,
  roles: [UserRole.ADMIN],
  children: [
    {
      authOnly: false,  // Override parent's authOnly
      path: AppRouterKeys.DASHBOARD,
      element: <DashboardPage />
    }
  ]
}
```

Now authorization is not needed to access the dashboard route.

---

## Role-based Components

### Role-specific Components

```typescript
{
  path: AppRouterKeys.PROFILE,
  element: <DefaultProfilePage />, // Fallback component
  authOnly: true,
  roleComponents: {
    [UserRole.ADMIN]: <AdminProfilePage />,
    [UserRole.USER]: <UserProfilePage />
  }
}
```

**How it works:**
- **Admin users** (`UserRole.ADMIN`) see `<AdminProfilePage />` with admin controls
- **Regular users** (`UserRole.USER`) see `<UserProfilePage />` with user features  
- **Unauthenticated users** or **unknown roles** see `<DefaultProfilePage />` (fallback)

This allows **one route path** (`/profile`) to serve **different content** based on user roles

### Complete Example: Dashboard Route

```typescript
// Different dashboard components for different roles
const AdminDashboard = () => (
  <div>
    <h1>Admin Dashboard</h1>
    <button>Manage Users</button>
    <button>System Settings</button>
  </div>
)

const UserDashboard = () => (
  <div>
    <h1>User Dashboard</h1>
    <button>My Profile</button>
    <button>My Orders</button>
  </div>
)

const GuestDashboard = () => (
  <div>
    <h1>Welcome!</h1>
    <button>Sign In</button>
    <button>Sign Up</button>
  </div>
)

// Route configuration
{
  path: AppRouterKeys.DASHBOARD,
  element: <GuestDashboard />, // Fallback for unauthenticated users
  roleComponents: {
    [UserRole.ADMIN]: <AdminDashboard />,
    [UserRole.USER]: <UserDashboard />
  }
}
```

---

## Adding Routes

To add a new route to the application, follow these steps:

### 1. **Define the Path**

Add a new path constant to `AppRouterKeys`:

```typescript
// src/shared/constants/app-router/app-router-keys.constant.ts
export const AppRouterKeys = {
  HOME: '/home',
  DASHBOARD: '/dashboard', // Add your new path
  NEW_FEATURE: '/new-feature'
} as const
```

### 2. **Add Route Identifier**

Declare a new key in the AppRoutes enum:

```typescript
// src/app/providers/app-router/enums/app-router.enum.ts
export enum AppRoutes {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  NEW_FEATURE = 'NEW_FEATURE' // Add your route key
}
```

### 3. **Add Route to Appropriate Module**

**For public routes (accessible to all users):**
```typescript
// src/app/providers/app-router/config/routes/public.routes.ts
export const publicRoutes = defineRoutes({
  [AppRoutes.NEW_FEATURE]: {
    path: AppRouterKeys.NEW_FEATURE,
    element: <NewFeaturePage />,
    authOnly: false
  }
})
```

**For admin routes (admin only):**
```typescript
// src/app/providers/app-router/config/routes/admin.routes.ts
export const adminRoutes = defineRoutes({
  [AppRoutes.ADMIN_FEATURE]: {
    path: AppRouterKeys.ADMIN_FEATURE,
    element: <AdminFeaturePage />,
    authOnly: true,
    roles: [UserRole.ADMIN]
  }
})
```

**For auth routes (guests only):**
```typescript
// src/app/providers/app-router/config/routes/auth.routes.ts
export const authRoutes = defineRoutes({
  [AppRoutes.SIGN_IN]: {
    path: AppRouterKeys.SIGN_IN,
    element: <SignInPage />,
    guestOnly: true
  }
})
```

### 4. **Routes are Auto-Combined**

Routes are automatically combined in `app-route.config.tsx` using `combineRoutes()`

```typescript
export const appRouteConfig = combineRoutes(
  publicRoutes,
  authRoutes, 
  adminRoutes
)
```

### 5. **Use Your Route**

```typescript
// In components
<Link to={AppRouterKeys.NEW_FEATURE}>New Feature</Link>

// Navigation
navigate(AppRouterKeys.NEW_FEATURE)
```

---

## Advanced Configuration

### Routes with Shared Configuration

Use `createRouteGroup()` for routes that share common properties:

```typescript
export const adminRoutes = createRouteGroup(
  {
    authOnly: true,
    roles: [UserRole.ADMIN],
    layout: AdminLayout
  },
  defineRoutes({
    [AppRoutes.ADMIN_USERS]: {
      path: AppRouterKeys.ADMIN_USERS,
      element: <AdminUsers />
    },
    [AppRoutes.ADMIN_SETTINGS]: {
      path: AppRouterKeys.ADMIN_SETTINGS,
      element: <AdminSettings />
    }
  })
)
```

### Creating New Route Modules

To create a new route category:

1. Create the file: `src/app/providers/app-router/config/routes/shop.routes.ts`
2. Use `defineRoutes()` to define your routes
3. Export the route group
4. Add it to `routes/index.ts`
5. Import and add to `combineRoutes()` in `app-route.config.tsx`

---

## Dynamic Routes

### Dynamic Route Paths and URL Building

To safely construct URLs with dynamic segments, use the `PathBuilder` utility. It helps to:

1. Extract required parameters from path templates
2. Validate presence of parameters before building URLs
3. Build URLs by injecting parameter values into path
4. Support partial or strict URL building

### PathBuilder Methods

| Method                        | Purpose                                                                                   | Use Case                                                                                          |
|-------------------------------|-------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------|
| `requiredParams(path)`        | Returns all parameter keys (e.g., `['userId', 'postId']`) from a path.                    | To introspect which parameters a route expects.                                                   |
| `missingParams(path, params)` | Returns keys missing in `params` but declared in `path`.                                  | To validate if all required parameters are provided before building a URL.                        |
| `build(path, params)`         | Builds a URL by injecting all parameters. Throws error if any required parameter missing. | Use when you want a guaranteed fully constructed URL.                                             |
| `safe(path, params)`          | Injects provided parameters only; missing parameters remain as placeholders.              | Use for partial URL construction or when you want to avoid throwing errors on missing parameters. |

### Example Usage

```typescript
const template = '/users/:userId/posts/:postId'

// Extract required parameters
const paramsRequired = PathBuilder.requiredParams(template)
// ['userId', 'postId']

// Check for missing parameters
const missing = PathBuilder.missingParams(template, { userId: '123' })
// ['postId']

// Build full URL (throws if params missing)
const fullPath = PathBuilder.build(template, { userId: '123', postId: 456 })
// '/users/123/posts/456'

// Build URL safely (missing params stay)
const safePath = PathBuilder.safe(template, { userId: '123' })
// '/users/123/posts/:postId'
```

### Integration with Routes

1. Route paths in AppRouterKeys:

```typescript
static readonly USER_PROFILE = '/users/:userId/profile'
```

2. Use PathBuilder.build() to generate URLs:

```typescript
const url = PathBuilder.build(AppRouterKeys.USER_PROFILE, { userId: '42' })
// '/users/42/profile'
```

---

## Route Configuration Helpers

### **`defineRoutes(routes)`**
Creates a typed route group.

```typescript
export const publicRoutes = defineRoutes({
  [AppRoutes.HOME]: {
    path: AppRouterKeys.HOME,
    element: <HomePage />
  }
})
```

### **`combineRoutes(...routeGroups)`**
Combines multiple route groups into a single configuration.

```typescript
export const appRouteConfig = combineRoutes(
  publicRoutes,
  authRoutes,
  adminRoutes
)
```

### **`createRouteGroup(baseConfig, routes)`**
Creates routes with shared configuration (layout, auth, roles, etc.).

```typescript
const adminRoutes = createRouteGroup(
  { 
    authOnly: true, 
    roles: [UserRole.ADMIN] 
  },
  defineRoutes({
    [AppRoutes.ADMIN_PANEL]: { 
      path: AppRouterKeys.ADMIN_PANEL, 
      element: <AdminPanel /> 
    }
  })
)
```

---

## Best Practices

### Performance Tips

- **Lazy load pages** - Use `React.lazy()` for route components
- **Optimize layouts** - Minimize layout re-renders
- **Use route-based code splitting** - Split bundles by routes

### Lazy Loading Example

```typescript
export const AuthLoginPageAsync = lazy(async () => {
  return import('./auth-login.page')
})

// Export with alias
export {
  AuthLoginPageAsync as AuthLoginPage
} from './auth-login/auth-login.page.async'
```

---

## Error Handling

### Fallback and Error Handling

> You must always include a catch all route at the bottom of `appRouteConfig`:

```typescript
{
  // other routes...
  
  [AppRoutes.NOT_FOUND]: {
    path: AppRouterKeys.ALL_MATCH,
    element: <NotFoundPage />
  }
}
```


