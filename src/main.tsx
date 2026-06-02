import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from './components/theme-provider'
import { routeTree } from './routeTree.gen'

// Create a new router instance
const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const queryClient = new QueryClient({
  queryCache: new QueryCache(),
})

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

/**
 * AUTH: When adding authentication, wrap the app with your auth provider here.
 * 
 * Example with a generic auth provider:
 * ```tsx
 * import { AuthProvider } from 'your-auth-provider'
 * 
 * <AuthProvider config={authConfig}>
 *   <ThemeProvider>
 *     <RouterProvider router={router} />
 *   </ThemeProvider>
 * </AuthProvider>
 * ```
 * 
 * The auth provider should be inside QueryClientProvider but outside ThemeProvider,
 * so that auth state changes can trigger query invalidation.
 */
root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider storageKey='vite-ui-theme'>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)
