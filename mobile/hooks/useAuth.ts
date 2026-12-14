import { useSyncExternalStore, useCallback, useEffect, useRef } from 'react'
import { useSecureStore } from './useSecureStore'
import { authenticateBiometric, hasBiometricHardware, isBiometricEnrolled } from '../utils/biometric'
import { Role } from '../types'
import { setMockState } from '../api/mockState'

interface User {
  id: string
  name: string
  role: Role
  email: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  biometricEnabled: boolean
  error: string | null
}

const MOCK_CREDENTIALS = {
  'john@example.com': { password: 'parent123', role: 'parent' as Role, id: 'p1', name: 'John Doe' },
  'rahul@cca.com': { password: 'coach123', role: 'coach' as Role, id: 'c1', name: 'Coach Rahul' },
}

const TOKEN_EXPIRY_DAYS = 30

// ---------------------------------------------------------------------------
// Shared auth store
// ---------------------------------------------------------------------------
// Auth state lives in a module-level store so every `useAuth()` consumer
// (root layout guards, login screen, profile screens) observes the same
// values. Before this, each call created its own useState, so login /
// logout in one component never updated the root `Stack.Protected` guards.

let authState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  biometricEnabled: false,
  error: null,
}

let authInitialized = false
let authInitPromise: Promise<void> | null = null

const authListeners = new Set<() => void>()

function setAuthState(next: AuthState) {
  authState = next
  authListeners.forEach((listener) => listener())
}

function subscribeAuth(listener: () => void): () => void {
  authListeners.add(listener)
  return () => {
    authListeners.delete(listener)
  }
}

function getAuthStateSnapshot(): AuthState {
  return authState
}

/**
 * Central auth state. Navigation is NOT performed here — the root
 * `Stack.Protected` guards in `app/_layout.tsx` react to
 * `isAuthenticated` / `isLoading` and redirect automatically.
 */
export function useAuth() {
  const state = useSyncExternalStore(subscribeAuth, getAuthStateSnapshot, getAuthStateSnapshot)

  const { saveAuthToken, getAuthToken, deleteAuthToken, setBiometricEnabled, getBiometricEnabled } =
    useSecureStore()

  const initializedRef = useRef(false)

  const initializeAuth = useCallback(async () => {
    if (initializedRef.current) return
    initializedRef.current = true

    if (!authInitPromise) {
      authInitPromise = (async () => {
        setAuthState({ ...authState, isLoading: true })

        const tokenData = await getAuthToken()
        const biometricEnabled = await getBiometricEnabled()

        if (tokenData && tokenData.expiresAt >= Date.now()) {
          setAuthState({
            user: {
              id: tokenData.id,
              name: tokenData.name,
              role: tokenData.role,
              email: tokenData.email,
            },
            isAuthenticated: true,
            isLoading: false,
            biometricEnabled,
            error: null,
          })
          setMockState({ role: tokenData.role })

          if (biometricEnabled) {
            const hardware = await hasBiometricHardware()
            const enrolled = hardware && (await isBiometricEnrolled())
            if (enrolled) {
              await authenticateBiometric()
            }
          }
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            biometricEnabled: false,
            error: null,
          })
        }

        authInitialized = true
      })()
    }

    await authInitPromise
  }, [getAuthToken, getBiometricEnabled])

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  const login = useCallback(
    async (
      email: string,
      password: string,
    ): Promise<{ success: boolean; error?: string; role?: Role }> => {
      const normalized = email.trim().toLowerCase()
      let resolvedEmail = normalized
      if (normalized === '9000000001') resolvedEmail = 'john@example.com'
      if (normalized === '9000000002') resolvedEmail = 'rahul@cca.com'

      await new Promise((resolve) => setTimeout(resolve, 800))

      const credentials = MOCK_CREDENTIALS[resolvedEmail as keyof typeof MOCK_CREDENTIALS]
      if (!credentials || credentials.password !== password) {
        setAuthState({
          ...authState,
          error: 'Invalid email or password',
        })
        return { success: false, error: 'Invalid email or password' }
      }

      const tokenData = {
        id: credentials.id,
        token: `mock_jwt_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        role: credentials.role,
        email: resolvedEmail,
        name: credentials.name,
        biometricEnabled: false,
        expiresAt: Date.now() + TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
      }

      await saveAuthToken(tokenData)
      setMockState({ role: credentials.role })

      setAuthState({
        user: {
          id: credentials.id,
          name: credentials.name,
          role: credentials.role,
          email: resolvedEmail,
        },
        isAuthenticated: true,
        isLoading: false,
        biometricEnabled: false,
        error: null,
      })

      return { success: true, role: credentials.role }
    },
    [saveAuthToken],
  )

  const logout = useCallback(async () => {
    await deleteAuthToken()
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      biometricEnabled: authState.biometricEnabled,
      error: null,
    })
  }, [deleteAuthToken])

  const toggleBiometric = useCallback(
    async (enabled: boolean) => {
      await setBiometricEnabled(enabled)
      setAuthState({ ...authState, biometricEnabled: enabled })
    },
    [setBiometricEnabled],
  )

  const clearError = useCallback(() => {
    setAuthState({ ...authState, error: null })
  }, [])

  return {
    ...state,
    login,
    logout,
    toggleBiometric,
    clearError,
    initializeAuth,
    authInitialized,
  }
}
