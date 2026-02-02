# AGENTS.md

Welcome, Antigravity Agent. This repository is a modern React application built with Vite, TypeScript, and Tailwind CSS. It follows a specific architecture optimized for scalability and clarity.

## 🛠 Commands

### Development & Build
- **Start Dev Server**: `npm run dev` - Runs the application on `localhost:8080` (usually).
- **Build Project**: `npm run build` - Produces a production-ready build in `dist/`.
- **Build (Dev Mode)**: `npm run build:dev` - Build with development settings.
- **Preview Build**: `npm run preview` - Serves the production build locally.

### Linting & Type Checking
- **Lint**: `npm run lint` - Runs ESLint with `typescript-eslint`.
- **Type Check**: `npx tsc --noEmit` - Validates TypeScript types without generating output.

### Testing (Vitest)
- **Run All Tests**: `npm run test` - Runs all tests in the `src/test` directory.
- **Watch Mode**: `npm run test:watch` - Runs tests in interactive watch mode.
- **Run Single Test File**: `npx vitest run src/test/example.test.ts`
- **Run Specific Test**: `npx vitest run -t "test name"`

---

## 🎨 Code Style & Guidelines

### 📦 Imports
- **Path Alias**: Always use the `@/` prefix for internal imports (configured in `tsconfig.json`).
  - Example: `import { Button } from "@/components/ui/button";`
- **Ordering**:
  1. React core and standard library hooks.
  2. External libraries (e.g., `lucide-react`, `zustand`, `react-router-dom`).
  3. Internal components (e.g., `@/components/ui/card`, `@/components/layout/Header`).
  4. Internal hooks, stores, and context.
  5. Utilities, types, constants, and mock data.

### 🏗 Component Structure
- **Definition**: 
  - **Page Components**: Use `export default function Name()`.
  - **Shared/UI Components**: Use `export const Name = ...` or `export { Name }`.
- **ForwardRef**: Use `forwardRef` for reusable UI components to allow parent components to access the underlying DOM element.
- **Props**: Define props using `interface` and name them `[ComponentName]Props`.
- **Styling**: Exclusively use Tailwind CSS. Use the `cn()` utility from `@/lib/utils` to merge classes conditionally.

### 🗃 State Management (Zustand)
- **Stores**: Located in `src/hooks/`.
- **Patterns**:
  - Use `persist` middleware for state that needs to survive page reloads (e.g., theme, sidebar state).
  - Use `immer` (via the `produce` function) for updating complex nested state objects.
  - Wrap the store in a custom hook named `use[Feature]Store`.

### 🧬 Types & Naming
- **Naming Conventions**:
  - **Folders**: `kebab-case`.
  - **Files**: `PascalCase` for components, `kebab-case` for hooks, utils, and types.
  - **Variables/Functions**: `camelCase`.
  - **Interfaces/Types**: `PascalCase`.
- **TypeScript**:
  - Favor `type` for simple data, state definitions, and union types.
  - Favor `interface` for component props and extendable objects.
  - Avoid `any`. Use `unknown` if the type is truly unknown, or define a proper interface.

### 🚦 Error Handling & Validation
- **Form Validation**: Use **Zod** for schema definition and **react-hook-form** for form state management.
- **Async Operations**: Use **TanStack Query** (`@tanstack/react-query`) for all data fetching and mutations. 
  - Handle loading and error states locally in components or use `ErrorBoundary`.
  - Use `sonner` for user-facing success/error toast notifications.

---

## 🧩 Architectural Patterns

### Folder Structure
- `src/components/ui/`: Atomic components (mostly shadcn/ui). DO NOT modify unless necessary; wrap or compose them instead.
- `src/components/[feature]/`: Components specific to a feature (e.g., `dashboard`, `admin-panel`).
- `src/components/layout/`: Global layout components like `AppSidebar`, `MainLayout`, etc.
- `src/hooks/`: Custom hooks and global Zustand stores.
- `src/lib/`: Shared utilities (`utils.ts`), mock data, and constants.
- `src/pages/`: Route-level components. Each file usually represents a single route.

### UI Components (shadcn/ui)
- When adding new UI components, use: `npx shadcn-ui@latest add [component-name]`.
- Follow the Radix UI accessibility patterns provided by shadcn/ui.

### Navigation
- Use `react-router-dom` for routing.
- Prefer `NavLink` for sidebar items to benefit from automatic active state styling.

---

## 🤖 Agent Interaction Protocol

1. **Verify Before Committing**: Always run `npm run lint` and `npm run test` before declaring a task complete.
2. **Follow Conventions**: Mimic existing code style for any new files. If you see a pattern in `src/components/ui`, follow it for new UI components.
3. **Proactive Documentation**: If you introduce a complex utility or a new global store, add a brief comment explaining its purpose.
4. **Mock Data**: When building new features without a backend, use `src/lib/mock-data.ts` to store and retrieve data.
5. **Responsiveness**: Ensure all new UI components are responsive using Tailwind's breakpoint prefixes (`sm:`, `md:`, `lg:`, etc.).
