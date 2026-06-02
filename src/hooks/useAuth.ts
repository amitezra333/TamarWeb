/**
 * AUTH: Placeholder hook for authentication.
 * 
 * When implementing authentication, replace this with your actual auth hook.
 * This file serves as documentation for the expected auth interface.
 * 
 * Example implementation with a generic auth provider:
 * 
 * ```tsx
 * import { useContext } from 'react'
 * import { AuthContext } from './AuthContext'
 * 
 * export const useAuth = () => {
 *   const context = useContext(AuthContext)
 *   if (!context) {
 *     throw new Error('useAuth must be used within an AuthProvider')
 *   }
 *   return context
 * }
 * ```
 * 
 * Or re-export from your auth provider SDK:
 * 
 * ```tsx
 * export { useAuth } from 'your-auth-provider-sdk'
 * ```
 */

export interface User {
  id: string
  email?: string
  name?: string
  picture?: string
}

export interface AuthState {
  /** Whether the user is currently authenticated */
  isAuthenticated: boolean
  /** Whether the auth state is still being determined (e.g., checking stored session) */
  isLoading: boolean
  /** The current user object, if authenticated */
  user: User | null
  /** Sign out the current user */
  logout: () => Promise<void>
}

/**
 * Hook to access authentication state and methods.
 * 
 * Currently returns a mock unauthenticated state.
 * Replace this implementation when adding a real auth provider.
 */
export const useAuth = (): AuthState => {
  // TODO: Replace with real auth implementation
  return {
    isAuthenticated: false,
    isLoading: false,
    user: null,
    logout: async () => {
      // TODO: Implement logout
      console.warn('Auth not implemented')
    },
  }
}

