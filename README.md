# Dekel Web

A modern React frontend application built with Vite, TanStack Router, TanStack Query, and Tailwind CSS.

## Tech Stack

- **React 19** - UI Library
- **Vite** - Build tool and dev server
- **TanStack Router** - Type-safe file-based routing
- **TanStack Query** - Data fetching and caching
- **Tailwind CSS v4** - Utility-first CSS framework
- **Jotai** - Atomic state management
- **Radix UI** - Accessible UI primitives

## Getting Started

### Prerequisites

- Node.js 20+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── api/          # API request utilities
├── assets/       # Static assets (images, etc.)
├── components/   # Reusable UI components
│   └── ui/       # Base UI components (shadcn/ui)
├── hooks/        # Custom React hooks (includes useAuth placeholder)
├── routes/       # File-based routes (TanStack Router)
├── state/        # Global state (atoms, queries, mutations)
├── styles.css    # Global styles
├── types/        # TypeScript type definitions
└── utils/        # Utility functions
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:4000
VITE_SHOW_DEV_TOOLS=true
```

## Adding Authentication

The app is prepared for authentication but currently runs without it. When you need to add auth:

1. **Install your auth provider** (e.g., Auth0, Clerk, Firebase Auth, etc.)

2. **Update `src/hooks/useAuth.ts`** - Replace the placeholder implementation with your auth hook

3. **Update `src/main.tsx`** - Wrap the app with your AuthProvider (see comments in file)

4. **Update `src/api/requests.ts`** - Implement `getAuthToken()` to return your session token

5. **Update `src/routes/_layout.tsx`** - Uncomment and adapt the auth guards and user menu (see comments in file)

6. **Create a login route** at `src/routes/login.tsx`

All the integration points are documented with `AUTH:` comments in the code.

## License

Private
